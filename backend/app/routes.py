from flask import Blueprint, request, jsonify
from app.services import ThreatDetectionService, RagService, LLMAgentService
from app.models.anomaly_detector import AnomalyDetector
import json

threat_bp = Blueprint('threats', __name__, url_prefix='/api/threats')
analytics_bp = Blueprint('analytics', __name__, url_prefix='/api/analytics')
agent_bp = Blueprint('agents', __name__, url_prefix='/api/agents')

threat_service = ThreatDetectionService()
rag_service = RagService()
llm_service = LLMAgentService()

# Threat Detection Routes
@threat_bp.route('/detect', methods=['POST'])
def detect_threat():
    """Detect threats in incoming logs"""
    data = request.json
    logs = data.get('logs', [])
    
    detections = threat_service.detect(logs)
    return jsonify({
        'status': 'success',
        'detections': detections,
        'count': len(detections)
    }), 200

@threat_bp.route('/incidents', methods=['GET'])
def get_incidents():
    """Retrieve all detected incidents"""
    incidents = threat_service.get_incidents()
    return jsonify({
        'status': 'success',
        'incidents': incidents,
        'total': len(incidents)
    }), 200

@threat_bp.route('/incident/<incident_id>', methods=['GET'])
def get_incident_detail(incident_id):
    """Get detailed information about a specific incident"""
    incident = threat_service.get_incident(incident_id)
    if incident:
        return jsonify({
            'status': 'success',
            'incident': incident
        }), 200
    return jsonify({
        'status': 'error',
        'message': 'Incident not found'
    }), 404

@threat_bp.route('/incident/<incident_id>/triage', methods=['POST'])
def triage_incident(incident_id):
    """Triage and analyze an incident using RAG and LLM"""
    data = request.json
    incident = threat_service.get_incident(incident_id)
    
    if not incident:
        return jsonify({'status': 'error', 'message': 'Incident not found'}), 404
    
    # Get threat intel using RAG
    threat_intel = rag_service.retrieve_threat_intel(incident)
    
    # Get LLM analysis
    analysis = llm_service.analyze_threat(incident, threat_intel)
    
    # Update incident with triage results
    threat_service.update_incident_triage(incident_id, {
        'threat_intel': threat_intel,
        'analysis': analysis,
        'status': 'triaged'
    })
    
    return jsonify({
        'status': 'success',
        'incident_id': incident_id,
        'threat_intel': threat_intel,
        'analysis': analysis
    }), 200

# Analytics Routes
@analytics_bp.route('/dashboard', methods=['GET'])
def get_dashboard_data():
    """Get dashboard metrics"""
    metrics = {
        'total_incidents': threat_service.count_incidents(),
        'critical_threats': threat_service.count_critical(),
        'detection_rate': threat_service.get_detection_rate(),
        'avg_response_time': threat_service.get_avg_response_time(),
        'threat_distribution': threat_service.get_threat_distribution()
    }
    return jsonify({
        'status': 'success',
        'metrics': metrics
    }), 200

@analytics_bp.route('/trends', methods=['GET'])
def get_threat_trends():
    """Get threat trends over time"""
    days = request.args.get('days', 7, type=int)
    trends = threat_service.get_trends(days)
    return jsonify({
        'status': 'success',
        'trends': trends
    }), 200

# Agent Routes
@agent_bp.route('/status', methods=['GET'])
def get_agent_status():
    """Get status of all agents"""
    status = llm_service.get_agent_status()
    return jsonify({
        'status': 'success',
        'agents': status
    }), 200

@agent_bp.route('/deploy', methods=['POST'])
def deploy_agent():
    """Deploy a new agent"""
    data = request.json
    agent_type = data.get('type')
    config = data.get('config', {})
    
    agent_id = llm_service.deploy_agent(agent_type, config)
    return jsonify({
        'status': 'success',
        'agent_id': agent_id,
        'message': 'Agent deployed successfully'
    }), 201

@agent_bp.route('/execute', methods=['POST'])
def execute_agent():
    """Execute an agent task"""
    data = request.json
    agent_id = data.get('agent_id')
    task = data.get('task')
    
    result = llm_service.execute_agent(agent_id, task)
    return jsonify({
        'status': 'success',
        'agent_id': agent_id,
        'result': result
    }), 200
