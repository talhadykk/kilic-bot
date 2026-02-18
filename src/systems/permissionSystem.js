const PermissionSchema = require("../database/models/Permission");

async function hasPermission(member, permission) {
    const data = await PermissionSchema.findOne({ guildId: member.guild.id });
    if (!data) return false;

    if (data.owners.includes(member.id)) return true;

    const memberRoles = member.roles.cache.map(r => r.id);

    return data.permissions[permission]?.some(p =>
        memberRoles.includes(p) || p === member.id
    );
}

module.exports = { hasPermission };
