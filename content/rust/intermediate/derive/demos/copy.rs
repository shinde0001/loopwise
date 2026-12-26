#[derive(Clone, Copy)]
struct Seat {
    row: u32,
    number: u32,
}

fn show(seat: Seat) {
    println!("Row {}, seat {}", seat.row, seat.number);
}

fn main() {
    let mine = Seat { row: 4, number: 12 };
    let yours = mine;
    show(mine);
    show(yours);
    println!("Still mine: row {}", mine.row);
}
