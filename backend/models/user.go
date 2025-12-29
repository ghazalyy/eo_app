package models

import "gorm.io/gorm"

type User struct {
	gorm.Model
	Name     string `json:"name" binding:"required"`
	Email    string `gorm:"unique" json:"email" binding:"required,email"`
	Password string `json:"-"`
	Role     string `json:"role" binding:"oneof=admin user"`
}