import numpy as np
from sklearn.ensemble import IsolationForest
from sklearn.preprocessing import StandardScaler
import json

class AnomalyDetector:
    """Anomaly detection using Isolation Forest and statistical analysis"""
    
    def __init__(self):
        self.iso_forest = IsolationForest(contamination=0.1, random_state=42)
        self.scaler = StandardScaler()
        self.is_fitted = False
        self.threshold = 0.5
        
    def fit(self, X_train):
        """Fit the anomaly detector on training data"""
        X_scaled = self.scaler.fit_transform(X_train)
        self.iso_forest.fit(X_scaled)
        self.is_fitted = True
        
    def detect(self, log_entry):
        """Detect if a log entry is anomalous
        
        Returns:
            Tuple of (is_anomaly: bool, score: float)
        """
        # Extract features from log
        features = self._extract_features(log_entry)
        
        if not features:
            return False, 0.0
        
        # Simple anomaly detection based on entropy and pattern matching
        entropy_score = self._calculate_entropy(log_entry)
        pattern_score = self._detect_pattern_anomaly(log_entry)
        
        combined_score = (entropy_score + pattern_score) / 2
        is_anomaly = combined_score > self.threshold
        
        return is_anomaly, combined_score
    
    def _extract_features(self, log_entry):
        """Extract features from log entry"""
        if isinstance(log_entry, str):
            return {
                'length': len(log_entry),
                'entropy': self._calculate_entropy(log_entry),
                'special_chars': sum(1 for c in log_entry if not c.isalnum() and not c.isspace())
            }
        return None
    
    def _calculate_entropy(self, text):
        """Calculate Shannon entropy of text"""
        if not text:
            return 0.0
        
        entropy = 0.0
        for char in set(text):
            prob = text.count(char) / len(text)
            entropy -= prob * np.log2(prob)
        
        # Normalize to 0-1
        return min(entropy / 8.0, 1.0)
    
    def _detect_pattern_anomaly(self, log_entry):
        """Detect anomalous patterns in log entry"""
        if isinstance(log_entry, str):
            # Check for suspicious patterns
            suspicious_patterns = [
                'error', 'fail', 'denied', 'unauthorized', 'exception',
                'segmentation fault', 'buffer overflow', 'shellcode'
            ]
            
            log_lower = log_entry.lower()
            pattern_count = sum(1 for pattern in suspicious_patterns if pattern in log_lower)
            
            return min(pattern_count / len(suspicious_patterns), 1.0)
        
        return 0.0
