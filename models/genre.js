module.exports = (sequelize, DataTypes) => {
    const genre = sequelize.define("genre", {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true
        },
        name: {
            type: DataTypes.STRING,
            allowNull: false,
            unique: true
        },
        description: {
            type: DataTypes.STRING,
            allowNull: true
        }
    },{
        tableName: "genre",
        timestamps: true    
    });

    genre.associate = (models) => {

        genre.belongsToMany(models.Komik, {
            through: "Komik_Genre",
            foreignKey: "genre_id",
            otherKey: "komik_id",
            as: "komik"
        });

    };
    
    return genre;
};