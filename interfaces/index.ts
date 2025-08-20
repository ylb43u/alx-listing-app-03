// interfaces/index.ts

// Props for the Card component
export interface CardProps {
  title: string;
  description: string;
  image: string;
}

// Props for the Button component
export interface ButtonProps {
  label: string;
  onClick: () => void;
  className?: string;
}


export interface PropertyProps {
  name: string;
  address: {
    state: string;
    city: string;
    country: string;
  };
  rating: number;
  category: string[];
  price: number;
  offers: {
    bed: string;
    shower: string;
    occupants: string;
  };
  image: string;
  discount: string;
}

export interface PillProps {
  label: string;
  onClick?: () => void;
  active?: boolean;
}