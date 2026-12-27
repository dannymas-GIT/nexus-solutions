from .base import DocumentService
from .docx import DocxDocumentService
from .pdf import PdfDocumentService
from .pptx import PptxDocumentService

_document_service: DocumentService | None = None


def get_document_service(document_type: str | None = None) -> DocumentService:
    """
    Factory function to get the appropriate document service based on document type.
    
    Args:
        document_type: The type of document to generate (docx, pptx, pdf)
        
    Returns:
        An instance of the appropriate DocumentService
    """
    # If no specific type is requested, return the cached service
    if document_type is None and _document_service is not None:
        return _document_service
    
    if document_type == "docx":
        return DocxDocumentService()
    elif document_type == "pptx":
        return PptxDocumentService()
    elif document_type == "pdf":
        return PdfDocumentService()
    else:
        raise ValueError(f"Unknown document type: {document_type}")
