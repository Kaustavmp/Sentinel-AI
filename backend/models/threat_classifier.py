import numpy as np

class ThreatClassifier:
    """Classify threats based on log patterns"""
    
    def __init__(self):
        self.threat_keywords = {
            'malware': ['trojan', 'ransomware', 'worm', 'virus', 'payload', 'shellcode'],
            'intrusion': ['brute force', 'sql injection', 'xss', 'rce', 'exploit'],
            'data_breach': ['exfiltration', 'steal', 'exfil', 'data out'],
            'ddos': ['flood', 'syn', 'udp flood', 'botnet'],
            'privilege_escalation': ['sudo', 'root', 'admin', 'privilege', 'elevation'],
            'lateral_movement': ['connected', 'scan', 'enumeration', 'reconnaissance'],
            'c2': ['command', 'control', 'beacon', 'callback', 'c2c']
        }
    
    def classify(self, log_entry):
        """Classify a log entry into threat categories
        
        Returns:
            Tuple of (threat_type: str, confidence: float)
        """
        if isinstance(log_entry, str):
            log_lower = log_entry.lower()
            
            scores = {}
            for threat_type, keywords in self.threat_keywords.items():
                match_count = sum(1 for keyword in keywords if keyword in log_lower)
                score = min(match_count / len(keywords), 1.0)
                scores[threat_type] = score
            
            if not scores or max(scores.values()) == 0:
                return 'unknown', 0.0
            
            best_threat = max(scores, key=scores.get)
            confidence = scores[best_threat]
            
            return best_threat, confidence
        
        return 'unknown', 0.0
