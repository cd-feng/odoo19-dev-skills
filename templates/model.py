# -*- coding: utf-8 -*-
from odoo import models, fields, api
from odoo.exceptions import ValidationError

class MyModel(models.Model):
    _name = 'my.module.model'
    _description = 'My Module Model'
    _order = 'name'

    name = fields.Char(string='名称', required=True)
    active = fields.Boolean(string='启用', default=True)
    description = fields.Text(string='描述')
    
    # 关联字段
    partner_id = fields.Many2one('res.partner', string='合作伙伴')
    line_ids = fields.One2many('my.module.model.line', 'model_id', string='明细行')

    @api.depends('name')
    def _compute_display_name(self):
        for record in self:
            record.display_name = f"{record.name}"

    @api.constrains('name')
    def _check_name(self):
        for record in self:
            if record.name and len(record.name) < 3:
                raise ValidationError("名称长度必须至少为 3 个字符。")
