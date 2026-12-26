struct Ferry {
    name: String,
    seats: u32,
    on_board: u32,
}

fn free_seats(ferry: &Ferry) -> u32 {
    ferry.seats - ferry.on_board
}

fn board(ferry: &mut Ferry, people: u32) {
    ferry.on_board += people;
}

fn main() {
    let mut heron = Ferry { name: String::from("Heron"), seats: 40, on_board: 0 };
    board(&mut heron, 12);
    println!("{}: {} seats free", heron.name, free_seats(&heron));
}
