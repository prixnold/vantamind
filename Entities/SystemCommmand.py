{
  "name": "SystemCommand",
  "type": "object",
  "properties": {
    "command": {
      "type": "string",
      "description": "The system command to execute"
    },
    "output": {
      "type": "string",
      "description": "Command output"
    },
    "exit_code": {
      "type": "number",
      "description": "Exit code of the command"
    },
    "execution_time": {
      "type": "number",
      "description": "Time taken to execute in seconds"
    },
    "environment": {
      "type": "string",
      "enum": [
        "linux",
        "windows",
        "macos",
        "docker"
      ],
      "default": "linux"
    },
    "category": {
      "type": "string",
      "enum": [
        "system",
        "build",
        "network",
        "security",
        "development"
      ],
      "default": "system"
    }
  },
  "required": [
    "command"
  ]
}