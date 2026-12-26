struct Ferry {
    seats: u32,
    on_board: u32,
}

impl Ferry {
    fn board(&mut self, people: u32) {
        self.on_board += people;
        assert!(self.on_board <= self.seats, "{} on board, but only {} seats", self.on_board, self.seats);
    }
}

fn main() {
    let mut gull = Ferry { seats: 40, on_board: 0 };
    gull.board(30);
    println!("{} on board", gull.on_board);
    gull.board(15);
    println!("{} on board", gull.on_board);
}
