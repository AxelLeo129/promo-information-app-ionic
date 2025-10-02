import React, { useState, useEffect } from 'react';
import { IonHeader, IonToolbar, IonTitle, IonButton, IonContent, IonModal, IonList, IonItem, IonSearchbar, IonIcon, IonLabel, IonInfiniteScroll, IonInfiniteScrollContent } from '@ionic/react';
import { locationOutline, closeOutline } from 'ionicons/icons';

interface LocationSearchModalProps {
	isOpen: boolean;
	onClose: () => void;
	searchQuery: string;
	onSearchQueryChange: (event: CustomEvent) => void;
	onSearch: (query: string) => void;
	filteredLocations: any[];
	onLocationSelect: (location: any) => void;
}

const LocationSearchModal: React.FC<LocationSearchModalProps> = ({
	isOpen,
	onClose,
	searchQuery,
	onSearchQueryChange,
	onSearch,
	filteredLocations,
	onLocationSelect,
}) => {
	const [visibleLocations, setVisibleLocations] = useState<any[]>([]);
	const [page, setPage] = useState(0);

	const ITEMS_PER_PAGE = 20;

	useEffect(() => {
		if (isOpen) {
			setVisibleLocations(filteredLocations.slice(0, ITEMS_PER_PAGE));
			setPage(1);
		}
	}, [isOpen, filteredLocations]);

	const loadMoreLocations = (event: CustomEvent<void>) => {
		setTimeout(() => {
			const newPage = page + 1;
			const newLocations = filteredLocations.slice(0, newPage * ITEMS_PER_PAGE);
			setVisibleLocations(newLocations);
			setPage(newPage);
			(event.target as HTMLIonInfiniteScrollElement).complete();
		}, 500);
	};

	return (
		<IonModal isOpen={isOpen} onDidDismiss={onClose}>
			<IonHeader>
				<IonToolbar color="primary">
					<IonTitle>Search Locations</IonTitle>
					<IonButton slot="end" onClick={onClose}>
						<IonIcon icon={closeOutline} />
					</IonButton>
				</IonToolbar>
			</IonHeader>
			<IonContent>
				<IonSearchbar
					value={searchQuery}
					onIonInput={onSearchQueryChange}
					debounce={500}
					placeholder="Search for locations"
				/>
				<IonButton
					onClick={() => onSearch(searchQuery)}
					expand="full"
					color="secondary"
					style={{ margin: '10px' }}
				>
					Search
				</IonButton>
				<IonList>
					{visibleLocations.map((location, index) => (
						<IonItem
							key={index}
							button
							onClick={() => onLocationSelect(location)}
							style={{
								margin: '10px',
								paddingTop: '10px',
								paddingBottom: '10px',
								display: 'flex',
								justifyContent: 'space-between',
								alignItems: 'center'
							}}
						>
							<div style={{ display: 'flex', alignItems: 'center' }}>
								<IonIcon icon={locationOutline} slot="start" color="primary" />
								<IonLabel style={{ marginLeft: '15px' }}>
									<h2 style={{ margin: 0, fontWeight: 'bold' }}>{location.Retail_Accounts}</h2>
									<p style={{ margin: 0 }}>{location.Address}</p>
								</IonLabel>
							</div>
							<IonLabel slot="end" style={{ textAlign: 'right', minWidth: '80px' }}>
								<p style={{ margin: 0, fontWeight: 'bold' }}>{location.distance} mi</p>
							</IonLabel>
						</IonItem>
					))}
				</IonList>
				<IonInfiniteScroll onIonInfinite={loadMoreLocations} threshold="100px" disabled={visibleLocations.length >= filteredLocations.length}>
					<IonInfiniteScrollContent loadingText="Loading more locations..."></IonInfiniteScrollContent>
				</IonInfiniteScroll>
			</IonContent>
		</IonModal>
	);
};

export default LocationSearchModal;