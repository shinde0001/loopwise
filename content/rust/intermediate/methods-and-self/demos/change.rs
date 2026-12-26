struct Ferry {
    seats: u32,
    on_board: u32,
}

impl Ferry {
    fn board(&mut self, people: u32) {
        self.on_board += people;
    }

    fn free(&self) -> u32 {
        self.seats - self.on_board
    }
}

fn main() {
    let mut swan = Ferry { seats: 120, on_board: 0 };
    swan.board(30);
    swan.board(25);
    println!("On board: {}, free: {}", swan.on_board, swan.free());
}
