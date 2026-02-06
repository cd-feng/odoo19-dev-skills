{
    'name': '模块名称',
    'version': '1.0',
    'summary': '模块摘要',
    'description': '模块的详细描述',
    'category': 'Uncategorized',
    'author': '作者姓名',
    'website': 'https://www.example.com',
    'license': 'LGPL-3',
    'depends': ['base'],
    'data': [
        'security/ir.model.access.csv',
        'views/views.xml',
        'views/templates.xml',
    ],
    'demo': [
        'demo/demo.xml',
    ],
    'installable': True,
    'application': False,
    'auto_install': False,
}
