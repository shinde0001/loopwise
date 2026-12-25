fn main() {
    let ferry = String::from("Lake Spirit");
    let seats = 120;
    let board_seats = seats;
    let board_name = ferry;
    println!("{} has {} seats", board_name, board_seats);
    println!("Seats still known: {}", seats);
    announce(board_name);
}

fn announce(name: String) {
    println!("Now boarding: {}", name);
}
