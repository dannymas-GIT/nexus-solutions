from abc import ABC, abstractmethod
from pathlib import Path
from typing import Any


class DocumentService(ABC):
    """Base abstract class for document generation services."""
    
    @abstractmethod
    async def generate_document(
        self, 
        template_name: str, 
        data: dict[str, Any], 
        output_path: str | None = None
    ) -> Path:
        """
        Generate a document from a template and data.
        
        Args:
            template_name: Name of the template to use
            data: Data to populate the template with
            output_path: Optional path where to save the document, relative to the configured output directory
            
        Returns:
            Path to the generated document
        """
    
    @abstractmethod
    async def list_templates(self) -> list[dict[str, Any]]:
        """
        List available templates.
        
        Returns:
            List of template metadata
        """
    
    @abstractmethod
    async def get_template_info(self, template_name: str) -> dict[str, Any]:
        """
        Get information about a specific template.
        
        Args:
            template_name: Name of the template
            
        Returns:
            Template metadata
        """
    
    @abstractmethod
    async def get_template_schema(self, template_name: str) -> dict[str, Any]:
        """
        Get the schema of data required for a specific template.
        
        Args:
            template_name: Name of the template
            
        Returns:
            JSON schema of the data required for the template
        """
