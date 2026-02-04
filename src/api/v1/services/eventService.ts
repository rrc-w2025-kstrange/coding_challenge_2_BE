export interface Event {
    id: number;
    name: string;
    date: string;
    capacity: number;
    registrationCount: number;
}

let events: Event[] = [
    {id: 1,	name: "Tech Conference 2025", date: "2025-03-15T09:00:00.000Z",	capacity: 200, registrationCount: 185},
    {id: 2,	name: "Startup Pitch Night", date: "2025-02-20T18:00:00.000Z",	capacity: 50, registrationCount: 12},
    {id: 3,	name: "Web Dev Workshop", date: "2025-02-10T10:00:00.000Z",	capacity: 30, registrationCount: 30},
];

export const getAllEvents = (): Event[] => events;

export const getEventById = (id: number): Event | undefined => {
    let event = events.find(x => x.id === id)

    return event;
}

export const getEventWithPopularity = (event: Event) => {
    const spotsRemaining = event.capacity - event.registrationCount;

    let popularityScore = 0;
    if (event.capacity > 0) {
        popularityScore = (event.registrationCount / event.capacity) * 100;
        popularityScore = parseFloat(popularityScore.toFixed(1));
    }

    let popularityTier = "";
    if (popularityScore >= 90) {
        popularityTier = "Hot";
    } else if (popularityScore >= 70) {
        popularityTier = "Popular";
    } else if (popularityScore >= 50) {
        popularityTier = "Moderate";
    } else if (popularityScore >= 25) {
        popularityTier = "Building";
    } else {
        popularityTier = "New";
    }

    return {
        event,
        spotsRemaining,
        popularityScore,
        popularityTier
    };
};

export const createEvent = (newEvent: {name: string; date: string; capacity: number}): Event => {
    let newId = 1;
    if (events.length > 0) {
        const lastEvent = events[events.length - 1];
        newId = lastEvent.id + 1;
    }

    const event: Event = {
        id: newId,
        name: newEvent.name,
        date: newEvent.date,
        capacity: newEvent.capacity,
        registrationCount: 0
    };

    events.push(event);

     return event;
};


export const updateEvent = async (
    id: number,
    eventData: Pick<Event, "name" | "date" | "capacity" | "registrationCount">
): Promise<Event> => {
    const index: number = events.findIndex((event: Event) => event.id === id);

    if (index === -1) {
        throw new Error(`Event with ID ${id} not found`);
    }

    events[index] = {
        ...events[index],
        ...eventData,
    };

    return structuredClone(events[index]);
};

export const deleteEvent = (id: number): string => {
    const event = events.find(event => event.id === id);

    if (!event) {
        return "Event not found";
    }

    events = events.filter(event => event.id !== id);

    return "Event deleted";
};