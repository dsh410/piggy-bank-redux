// Labels: what kind of data each box holds
const piggyName: string = 'My Piggy Bank';
let coins: number = 5;

coins = 10;

// A list of words. The [] means "a list of".
const wishes: string[] = ['Bike', 'Video game'];

// A label for a whole object: what boxes it has, and what goes in each one
type Bank = {
    coins: number;
    isSaving: boolean;
    error: string;
  };
  
  const myBank: Bank = { coins: 10, isSaving: false, error: '' };