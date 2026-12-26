struct Ferry {
    on_board: u32,
}

impl Ferry {
    fn board(&mut self, people: u32) {
        self.on_board += people;
    }
}

fn main() {
    let swan = Ferry { on_board: 0 };
    swan.board(30);
    println!("On board: {}", swan.on_board);
}
