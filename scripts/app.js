/**
 * Ethiopian History Timeline Application
 * Main JavaScript file handling interactive features
 */

class EthiopianHistoryApp {
    constructor() {
        this.currentFilter = 'all';
        this.currentView = 'timeline';
        this.searchTerm = '';
        this.data = null;
        
        this.init();
    }

    async init() {
        try {
            this.showLoading();
            await this.loadData();
            this.setupEventListeners();
            this.renderTimeline();
            this.renderCards();
            this.hideLoading();
        } catch (error) {
            console.error('Failed to initialize app:', error);
            this.hideLoading();
            this.showError('Failed to load historical data. Please refresh the page.');
        }
    }

    loadData() {
        // Load data from the data.js file
        this.data = window.ethiopianHistory || ethiopianHistory;
        this.detailedData = window.detailedData || detailedData;
    }

    setupEventListeners() {
        // Search functionality
        const searchInput = document.getElementById('searchInput');
        searchInput.addEventListener('input', (e) => {
            this.searchTerm = e.target.value.toLowerCase();
            this.filterAndRender();
        });

        // Filter pills
        const filterPills = document.querySelectorAll('.filter-pill');
        filterPills.forEach(pill => {
            pill.addEventListener('click', (e) => {
                this.setFilter(e.target.dataset.filter);
            });
        });

        // View toggle
        const toggleBtns = document.querySelectorAll('.toggle-btn');
        toggleBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.setView(e.target.dataset.view);
            });
        });

        // Modal close
        const modalClose = document.getElementById('modalClose');
        modalClose.addEventListener('click', () => {
            this.closeModal();
        });

        // Close modal on outside click
        const modal = document.getElementById('detailModal');
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                this.closeModal();
            }
        });

        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                this.closeModal();
            }
        });
    }

    setFilter(filter) {
        this.currentFilter = filter;
        
        // Update active filter pill
        document.querySelectorAll('.filter-pill').forEach(pill => {
            pill.classList.remove('active');
        });
        document.querySelector(`[data-filter="${filter}"]`).classList.add('active');
        
        this.filterAndRender();
    }

    setView(view) {
        this.currentView = view;
        
        // Update active toggle button
        document.querySelectorAll('.toggle-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        document.querySelector(`[data-view="${view}"]`).classList.add('active');
        
        // Toggle views
        const timelineView = document.getElementById('timelineView');
        const cardsView = document.getElementById('cardsView');
        
        if (view === 'timeline') {
            timelineView.classList.add('active');
            cardsView.classList.remove('active');
        } else {
            timelineView.classList.remove('active');
            cardsView.classList.add('active');
        }
    }

    filterAndRender() {
        if (this.currentView === 'timeline') {
            this.renderTimeline();
        } else {
            this.renderCards();
        }
    }

    matchesFilter(item, filter) {
        if (filter === 'all') return true;
        
        const period = item.period || item.periodName || '';
        const category = item.category || item.type || '';
        
        switch (filter) {
            case 'ancient':
                return period.includes('Ancient') || category.includes('ancient');
            case 'zagwe':
                return period.includes('Zagwe') || category.includes('zagwe');
            case 'solomonic':
                return period.includes('Solomonic') || category.includes('solomonic');
            case 'modern':
                return period.includes('Modern') || category.includes('modern');
            default:
                return true;
        }
    }

    matchesSearch(item) {
        if (!this.searchTerm) return true;
        
        const searchFields = [
            item.name,
            item.description,
            item.reignYears,
            item.achievements?.join(' '),
            item.significance?.join(' '),
            item.period,
            item.periodName
        ].filter(Boolean).join(' ').toLowerCase();
        
        return searchFields.includes(this.searchTerm);
    }

    renderTimeline() {
        const timeline = document.getElementById('mainTimeline');
        timeline.innerHTML = '';
        
        // Create timeline line
        const timelineLine = document.createElement('div');
        timelineLine.className = 'timeline-line';
        timeline.appendChild(timelineLine);
        
        const items = this.getFilteredTimelineItems();
        
        items.forEach((item, index) => {
            const timelineItem = this.createTimelineItem(item, index);
            timeline.appendChild(timelineItem);
        });
        
        // Add fade-in animation
        timeline.classList.add('fade-in');
    }

    getFilteredTimelineItems() {
        const items = [];
        
        // Process each historical period
        if (this.data.ancient && this.currentFilter !== 'solomonic' && this.currentFilter !== 'modern') {
            // Add kingdom segments for ancient period
            if (this.data.ancient.kingdoms) {
                this.data.ancient.kingdoms.forEach(kingdom => {
                    items.push({
                        type: 'kingdom',
                        ...kingdom,
                        period: 'ancient',
                        timelineDate: `${kingdom.timelineStart.formatted} - ${kingdom.timelineEnd.formatted}`
                    });
                });
            }
            
            // Add major events
            this.data.ancient.kingdoms?.forEach(kingdom => {
                kingdom.majorEvents?.forEach(event => {
                    items.push({
                        type: 'event',
                        ...event,
                        period: 'ancient',
                        category: 'ancient'
                    });
                });
            });
        }
        
        // Add Zagwe period
        if (this.data.zagwe && this.currentFilter !== 'solomonic' && this.currentFilter !== 'modern') {
            if (this.data.zagwe.kingdoms) {
                this.data.zagwe.kingdoms.forEach(kingdom => {
                    items.push({
                        type: 'kingdom',
                        ...kingdom,
                        period: 'zagwe',
                        timelineDate: `${kingdom.timelineStart.formatted} - ${kingdom.timelineEnd.formatted}`
                    });
                });
            }
        }
        
        // Add Solomonic period
        if (this.data.solomonic && this.currentFilter !== 'modern') {
            this.data.solomonic.periods?.forEach(solomonicPeriod => {
                items.push({
                    type: 'period',
                    ...solomonicPeriod,
                    period: 'solomonic',
                    timelineDate: solomonicPeriod.timelineDate
                });
            });
        }
        
        // Add Modern period
        if (this.data.modern && (this.currentFilter === 'modern' || this.currentFilter === 'all')) {
            items.push({
                type: 'period',
                ...this.data.modern,
                period: 'modern',
                timelineDate: this.data.modern.timelineDate
            });
        }
        
        // Filter and sort items
        return items
            .filter(item => this.matchesFilter(item, this.currentFilter))
            .filter(item => this.matchesSearch(item))
            .sort((a, b) => {
                // Sort by timeline date
                const dateA = new Date(a.timelineDate?.replace(/(\w+)\s+(\d+)/, '$1 $2 2023'));
                const dateB = new Date(b.timelineDate?.replace(/(\w+)\s+(\d+)/, '$1 $2 2023'));
                return dateA - dateB;
            });
    }

    createTimelineItem(item, index) {
        const timelineItem = document.createElement('div');
        timelineItem.className = `timeline-item ${index % 2 === 0 ? 'left' : 'right'}`;
        
        const timelineContent = document.createElement('div');
        timelineContent.className = 'timeline-content';
        timelineContent.addEventListener('click', () => this.showDetailModal(item));
        
        // Create content based on item type
        if (item.type === 'kingdom') {
            timelineContent.innerHTML = `
                <div class="kingdom-segment kingdom-${item.period}" style="margin-bottom: 12px;"></div>
                <h3>${item.name}</h3>
                <p class="timeline-date">${item.timelineDate}</p>
                <p>${item.description}</p>
                ${item.significance ? `<div class="card-tags">${item.significance.slice(0, 2).map(sig => 
                    `<span class="card-tag">${sig.substring(0, 30)}...</span>`
                ).join('')}</div>` : ''}
            `;
        } else if (item.type === 'period') {
            timelineContent.innerHTML = `
                <h3>${item.name}</h3>
                <p class="timeline-date">${item.timelineDate}</p>
                <p>${item.description}</p>
                ${item.rulers ? `<p><strong>Notable rulers:</strong> ${item.rulers.slice(0, 3).map(r => r.name).join(', ')}</p>` : ''}
            `;
        } else {
            timelineContent.innerHTML = `
                <h3>${item.name}</h3>
                <p class="timeline-date">${item.timelineDate.formatted}</p>
                <p>${item.description}</p>
                ${item.significance ? `<p><strong>Significance:</strong> ${item.significance}</p>` : ''}
            `;
        }
        
        const timelineMarker = document.createElement('div');
        timelineMarker.className = 'timeline-marker';
        timelineMarker.addEventListener('click', (e) => {
            e.stopPropagation();
            this.showDetailModal(item);
        });
        
        timelineItem.appendChild(timelineContent);
        timelineItem.appendChild(timelineMarker);
        
        return timelineItem;
    }

    renderCards() {
        const cardsGrid = document.getElementById('cardsGrid');
        cardsGrid.innerHTML = '';
        
        const items = this.getFilteredCardsItems();
        
        items.forEach(item => {
            const card = this.createCard(item);
            cardsGrid.appendChild(card);
        });
        
        // Add fade-in animation
        cardsGrid.classList.add('fade-in');
    }

    getFilteredCardsItems() {
        const items = [];
        
        // Add kingdoms
        if (this.data.ancient?.kingdoms) {
            this.data.ancient.kingdoms.forEach(kingdom => {
                items.push({
                    type: 'kingdom',
                    ...kingdom,
                    period: 'ancient',
                    periodName: 'Ancient Period'
                });
            });
        }
        
        if (this.data.zagwe?.kingdoms) {
            this.data.zagwe.kingdoms.forEach(kingdom => {
                items.push({
                    type: 'kingdom',
                    ...kingdom,
                    period: 'zagwe',
                    periodName: 'Zagwe Dynasty'
                });
            });
        }
        
        // Add rulers
        if (this.data.solomonic?.periods) {
            this.data.solomonic.periods.forEach(period => {
                period.rulers?.forEach(ruler => {
                    items.push({
                        type: 'ruler',
                        ...ruler,
                        period: 'solomonic',
                        periodName: 'Solomonic Dynasty'
                    });
                });
            });
        }
        
        if (this.data.modern?.rulers) {
            this.data.modern.rulers.forEach(ruler => {
                items.push({
                    type: 'ruler',
                    ...ruler,
                    period: 'modern',
                    periodName: 'Modern Era'
                });
            });
        }
        
        // Add events
        const allEvents = [];
        if (this.data.ancient?.kingdoms) {
            this.data.ancient.kingdoms.forEach(kingdom => {
                kingdom.majorEvents?.forEach(event => {
                    allEvents.push({...event, period: 'ancient', periodName: 'Ancient Period'});
                });
            });
        }
        
        if (this.data.modern?.majorEvents) {
            this.data.modern.majorEvents.forEach(event => {
                allEvents.push({...event, period: 'modern', periodName: 'Modern Era'});
            });
        }
        
        items.push(...allEvents);
        
        // Filter and sort
        return items
            .filter(item => this.matchesFilter(item, this.currentFilter))
            .filter(item => this.matchesSearch(item))
            .sort((a, b) => {
                // Sort by timeline date or reign years
                const dateA = a.timelineDate?.formatted || a.reignYears || a.period;
                const dateB = b.timelineDate?.formatted || b.reignYears || b.period;
                return dateA.localeCompare(dateB);
            });
    }

    createCard(item) {
        const card = document.createElement('div');
        card.className = 'card';
        card.addEventListener('click', () => this.showDetailModal(item));
        
        // Create placeholder image based on type
        const imageClass = `card-image card-image-${item.type || 'default'}`;
        
        let content = '';
        if (item.type === 'ruler') {
            content = `
                <div class="${imageClass}"></div>
                <div class="card-content">
                    <h3 class="card-title">${item.name}</h3>
                    <p class="card-period">${item.reignYears || item.timelineDate?.formatted}</p>
                    <p class="card-description">${item.achievements?.[0] || item.description || 'Significant ruler in Ethiopian history'}</p>
                    <div class="card-tags">
                        <span class="card-tag">${item.periodName}</span>
                        ${item.achievements ? `<span class="card-tag">${item.achievements.length} achievements</span>` : ''}
                    </div>
                </div>
            `;
        } else if (item.type === 'event') {
            content = `
                <div class="${imageClass}"></div>
                <div class="card-content">
                    <h3 class="card-title">${item.name}</h3>
                    <p class="card-period">${item.timelineDate?.formatted || item.year}</p>
                    <p class="card-description">${item.description}</p>
                    <div class="card-tags">
                        <span class="card-tag">${item.periodName}</span>
                        ${item.significance ? `<span class="card-tag">Historical significance</span>` : ''}
                    </div>
                </div>
            `;
        } else {
            content = `
                <div class="${imageClass}"></div>
                <div class="card-content">
                    <h3 class="card-title">${item.name}</h3>
                    <p class="card-period">${item.dateRange || item.timelineDate}</p>
                    <p class="card-description">${item.description}</p>
                    <div class="card-tags">
                        <span class="card-tag">${item.periodName}</span>
                        ${item.rulers ? `<span class="card-tag">${item.rulers.length} rulers</span>` : ''}
                    </div>
                </div>
            `;
        }
        
        card.innerHTML = content;
        return card;
    }

    showDetailModal(item) {
        const modal = document.getElementById('detailModal');
        const modalTitle = document.getElementById('modalTitle');
        const modalBody = document.getElementById('modalBody');
        
        // Set title
        modalTitle.textContent = item.name || item.title || 'Historical Item';
        
        // Create detailed content
        let content = '';
        
        if (item.type === 'ruler') {
            content = this.createRulerDetail(item);
        } else if (item.type === 'event') {
            content = this.createEventDetail(item);
        } else {
            content = this.createKingdomDetail(item);
        }
        
        modalBody.innerHTML = content;
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    createRulerDetail(ruler) {
        return `
            <div class="ruler-detail">
                <div class="detail-section">
                    <h4>Reign Period</h4>
                    <p>${ruler.reignYears || ruler.timelineDate?.formatted || 'Unknown'}</p>
                </div>
                
                ${ruler.achievements && ruler.achievements.length > 0 ? `
                <div class="detail-section">
                    <h4>Major Achievements</h4>
                    <ul>
                        ${ruler.achievements.map(achievement => `<li>${achievement}</li>`).join('')}
                    </ul>
                </div>
                ` : ''}
                
                ${ruler.description ? `
                <div class="detail-section">
                    <h4>Historical Significance</h4>
                    <p>${ruler.description}</p>
                </div>
                ` : ''}
                
                <div class="detail-section">
                    <h4>Period</h4>
                    <p>${ruler.periodName}</p>
                </div>
            </div>
        `;
    }

    createEventDetail(event) {
        return `
            <div class="event-detail">
                <div class="detail-section">
                    <h4>Date</h4>
                    <p>${event.timelineDate?.formatted || event.year || 'Unknown'}</p>
                </div>
                
                <div class="detail-section">
                    <h4>Description</h4>
                    <p>${event.description}</p>
                </div>
                
                ${event.significance ? `
                <div class="detail-section">
                    <h4>Historical Significance</h4>
                    <p>${event.significance}</p>
                </div>
                ` : ''}
                
                <div class="detail-section">
                    <h4>Period</h4>
                    <p>${event.periodName || event.period}</p>
                </div>
            </div>
        `;
    }

    createKingdomDetail(kingdom) {
        return `
            <div class="kingdom-detail">
                <div class="detail-section">
                    <h4>Time Period</h4>
                    <p>${kingdom.dateRange || `${kingdom.timelineStart?.formatted} - ${kingdom.timelineEnd?.formatted}`}</p>
                </div>
                
                <div class="detail-section">
                    <h4>Description</h4>
                    <p>${kingdom.description}</p>
                </div>
                
                ${kingdom.significance && kingdom.significance.length > 0 ? `
                <div class="detail-section">
                    <h4>Historical Significance</h4>
                    <ul>
                        ${kingdom.significance.map(sig => `<li>${sig}</li>`).join('')}
                    </ul>
                </div>
                ` : ''}
                
                ${kingdom.rulers && kingdom.rulers.length > 0 ? `
                <div class="detail-section">
                    <h4>Notable Rulers</h4>
                    <div class="rulers-list">
                        ${kingdom.rulers.map(ruler => `
                            <div class="ruler-item">
                                <strong>${ruler.name}</strong> - ${ruler.reignYears || ruler.timelineDate?.formatted}
                                ${ruler.achievements ? `<p>${ruler.achievements[0]}</p>` : ''}
                            </div>
                        `).join('')}
                    </div>
                </div>
                ` : ''}
                
                ${kingdom.majorEvents && kingdom.majorEvents.length > 0 ? `
                <div class="detail-section">
                    <h4>Major Events</h4>
                    <ul>
                        ${kingdom.majorEvents.map(event => `
                            <li><strong>${event.name}</strong> (${event.timelineDate?.formatted || event.year}): ${event.description}</li>
                        `).join('')}
                    </ul>
                </div>
                ` : ''}
            </div>
        `;
    }

    closeModal() {
        const modal = document.getElementById('detailModal');
        modal.classList.remove('active');
        document.body.style.overflow = 'auto';
    }

    showLoading() {
        document.getElementById('loadingIndicator').classList.add('active');
    }

    hideLoading() {
        document.getElementById('loadingIndicator').classList.remove('active');
    }

    showError(message) {
        // Simple error display - could be enhanced with a proper notification system
        alert(message);
    }
}

// Initialize the application when the DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.ethiopianHistoryApp = new EthiopianHistoryApp();
});

// Add some additional styling for detail sections
const additionalStyles = `
<style>
.detail-section {
    margin-bottom: 24px;
    padding-bottom: 16px;
    border-bottom: 1px solid var(--border-stroke);
}

.detail-section:last-child {
    border-bottom: none;
    margin-bottom: 0;
}

.detail-section h4 {
    font-size: 18px;
    font-weight: 600;
    color: var(--text-primary);
    margin-bottom: 8px;
}

.detail-section p {
    color: var(--text-primary);
    line-height: 1.6;
}

.detail-section ul {
    padding-left: 20px;
    color: var(--text-primary);
}

.detail-section li {
    margin-bottom: 8px;
}

.rulers-list {
    display: flex;
    flex-direction: column;
    gap: 16px;
}

.ruler-item {
    padding: 12px;
    background-color: var(--parchment);
    border-radius: 8px;
}

.ruler-item strong {
    color: var(--regal-red);
    display: block;
    margin-bottom: 4px;
}

.ruler-item p {
    margin: 4px 0 0 0;
    font-size: 14px;
    color: var(--text-secondary);
}

.card-image-default {
    background: linear-gradient(135deg, var(--regal-red), var(--gold-accent));
}

.card-image-ruler {
    background: linear-gradient(135deg, var(--event-highlight), var(--success-growth));
}

.card-image-event {
    background: linear-gradient(135deg, var(--conflict-warning), var(--regal-red));
}
</style>
`;

// Add the additional styles to the document
document.head.insertAdjacentHTML('beforeend', additionalStyles);