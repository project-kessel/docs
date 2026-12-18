load("kessel.star", "resource", "one", "text")
load("extensions/rbac.star", "add_unified_permission")
load("workspace/reporters/rbac/workspace.star", "workspace")

reporter("drive")

drive_document_view = add_unified_permission("drive", "document", "view")

document = resource(id_type=text(), final=True, fields={
    "workspace": one(workspace),
}, permissions={
    "view": lambda d: drive_document_view(d.workspace),
})
