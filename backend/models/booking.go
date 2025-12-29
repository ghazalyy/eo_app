package models

import (
	"time"

	"gorm.io/gorm"
)

type Booking struct {
	gorm.Model
	EventName string    `json:"event_name" binding:"required"`
	EventDate time.Time `json:"event_date" binding:"required"`
	Status    string    `json:"status"`
	UserID    uint      `json:"user_id"`
	User      User      `gorm:"foreignKey:UserID" json:"-"`
	ServiceID uint      `json:"service_id" binding:"required"`
	Service   Service   `gorm:"foreignKey:ServiceID" json:"service"`
}