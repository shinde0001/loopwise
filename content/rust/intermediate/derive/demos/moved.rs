struct Seat {
    row: u32,
    number: u32,
}

fn show(seat: Seat) {
    println!("Row {}, seat {}", seat.row, seat.number);
}

fn main() {
    let mine = Seat { row: 4, number: 12 };
    show(mine);
    println!("Still mine: row {}", mine.row);
}
