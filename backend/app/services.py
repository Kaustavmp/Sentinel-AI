import json
from datetime import datetime, timedelta
import uuid
from app.models.anomaly_detector import AnomalyDetector
from app.models.threat_classifier import ThreatClassifier

class ThreatDetectionService:
    """Service for threat detection and incident management"""
    
    def __init__(self):
        self.incidents = {}
        self.anomaly_detector = AnomalyDetector()
        self.threat_classifier = ThreatClassifier()
        
    def detect(self, logs):
        """Detect threats in logs"""
        detections = []
        
        for log in logs:
            # Anomaly detection
            is_anomaly, score = self.anomaly_detector.detect(log)
            
            if is_anomaly:
                # Classify threat
                threat_type, confidence = self.threat_classifier.classify(log)
                
                detection = {
                    'id': str(uuid.uuid4()),
                    'timestamp': datetime.now().isoformat(),
                    'log': log,
                    'anomaly_score': float(score),
                    'threat_type': threat_type,
                    'confidence': float(confidence),
                    'severity': self._calculate_severity(score, confidence)
                }
                
                incident = self._create_incident(detection)
                self.incidents[incident['id']] = incident
                detections.append(detection)
        
        return detections
    
    def _calculate_severity(self, anomaly_score, confidence):
        """Calculate threat severity"""
        combined_score = (anomaly_score + confidence) / 2
        if combined_score >= 0.8:
            return 'CRITICAL'
        elif combined_score >= 0.6:
            return 'HIGH'
        elif combined_score >= 0.4:
            return 'MEDIUM'
        else:
            return 'LOW'
    
    def _create_incident(self, detection):
        """Create incident from detection"""
        incident_id = str(uuid.uuid4())
        return {
            'id': incident_id,
            'detection_id': detection['id'],
            'status': 'new',
            'timestamp': detection['timestamp'],
            'threat_type': detection['threat_type'],
            'severity': detection['severity'],
            'anomaly_score': detection['anomaly_score'],
            'confidence': detection['confidence'],
            'log_data': detection['log'],
            'triage_data': None,
            'response_actions': []
        }
    
    def get_incidents(self):
        """Get all incidents"""
        return list(self.incidents.values())
    
    def get_incident(self, incident_id):
        """Get specific incident"""
        return self.incidents.get(incident_id)
    
    def update_incident_triage(self, incident_id, triage_data):
        """Update incident with triage information"""
        if incident_id in self.incidents:
            self.incidents[incident_id]['triage_data'] = triage_data
            self.incidents[incident_id]['status'] = 'triaged'
    
    def count_incidents(self):
        """Count total incidents"""
        return len(self.incidents)
    
    def count_critical(self):
        """Count critical incidents"""
        return sum(1 for inc in self.incidents.values() if inc['severity'] == 'CRITICAL')
    
    def get_detection_rate(self):
        """Get detection rate"""
        return min(100, len(self.incidents) * 0.5)  # Placeholder
    
    def get_avg_response_time(self):
        """Get average response time in seconds"""
        return 45  # Placeholder
    
    def get_threat_distribution(self):
        """Get distribution of threat types"""
        distribution = {}
        for incident in self.incidents.values():
            threat_type = incident['threat_type']
            distribution[threat_type] = distribution.get(threat_type, 0) + 1
        return distribution
    
    def get_trends(self, days=7):
        """Get threat trends over time"""
        trends = []
        now = datetime.now()
        for i in range(days):
            date = now - timedelta(days=i)
            count = sum(1 for inc in self.incidents.values() 
                       if datetime.fromisoformat(inc['timestamp']).date() == date.date())
            trends.append({
                'date': date.strftime('%Y-%m-%d'),
                'incidents': count
            })
        return list(reversed(trends))


class RagService:
    """Retrieval-Augmented Generation service for threat intelligence"""
    
    def __init__(self):
        self.threat_intel_db = self._initialize_threat_intel()
    
    def _initialize_threat_intel(self):
        """Initialize threat intelligence database"""
        return {
            'cves': [],
            'mitre_attacks': [],
            'indicators': [],
            'tactics': []
        }
    
    def retrieve_threat_intel(self, incident):
        """Retrieve relevant threat intelligence for an incident"""
        threat_type = incident.get('threat_type', '')
        
        intel = {
            'related_cves': self._get_related_cves(threat_type),
            'mitre_techniques': self._get_mitre_techniques(threat_type),
            'indicators': self._get_indicators(threat_type),
            'response_procedures': self._get_response_procedures(threat_type)
        }
        
        return intel
    
    def _get_related_cves(self, threat_type):
        """Get related CVEs"""
        return [
            {
                'id': 'CVE-2024-0001',
                'severity': 'HIGH',
                'description': f'Related to {threat_type}',
                'published': '2024-01-15'
            }
        ]
    
    def _get_mitre_techniques(self, threat_type):
        """Get MITRE ATT&CK techniques"""
        return [
            {
                'id': 'T1001',
                'name': 'Data Obfuscation',
                'tactic': 'Command and Control',
                'probability': 0.85
            }
        ]
    
    def _get_indicators(self, threat_type):
        """Get indicators of compromise"""
        return [
            {
                'type': 'IP',
                'value': '192.168.1.100',
                'severity': 'HIGH'
            },
            {
                'type': 'domain',
                'value': 'malicious-domain.com',
                'severity': 'CRITICAL'
            }
        ]
    
    def _get_response_procedures(self, threat_type):
        """Get incident response procedures"""
        return [
            'Isolate affected systems',
            'Collect forensic evidence',
            'Block malicious IPs',
            'Revoke compromised credentials'
        ]


class LLMAgentService:
    """Service for LLM-powered agents"""
    
    def __init__(self):
        self.agents = {}
        self.agent_counter = 0
    
    def analyze_threat(self, incident, threat_intel):
        """Analyze threat using LLM"""
        analysis = {
            'summary': f"Detected {incident['threat_type']} threat with {incident['confidence']:.0%} confidence",
            'risk_assessment': {
                'impact': 'HIGH',
                'likelihood': 'HIGH',
                'overall_risk': 'CRITICAL'
            },
            'recommendations': [
                'Immediately isolate affected systems',
                'Activate incident response team',
                'Monitor related systems for lateral movement',
                'Preserve forensic evidence'
            ],
            'predicted_next_actions': [
                'Privilege escalation attempt',
                'Data exfiltration',
                'Lateral movement to other systems'
            ]
        }
        return analysis
    
    def get_agent_status(self):
        """Get status of all agents"""
        return [
            {
                'id': agent_id,
                'type': 'ThreatAnalyzer',
                'status': 'active',
                'tasks_completed': 10,
                'last_activity': datetime.now().isoformat()
            }
            for agent_id in self.agents
        ]
    
    def deploy_agent(self, agent_type, config):
        """Deploy a new agent"""
        agent_id = f"agent_{self.agent_counter}"
        self.agent_counter += 1
        
        self.agents[agent_id] = {
            'type': agent_type,
            'config': config,
            'status': 'active',
            'created_at': datetime.now().isoformat()
        }
        
        return agent_id
    
    def execute_agent(self, agent_id, task):
        """Execute an agent task"""
        if agent_id not in self.agents:
            return None
        
        result = {
            'agent_id': agent_id,
            'task': task,
            'status': 'completed',
            'result': f'Task completed: {task}',
            'timestamp': datetime.now().isoformat()
        }
        
        return result
