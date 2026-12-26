struct Ferry {
    name: String,
    seats: u32,
    on_board: u32,
}

impl Ferry {
    fn free(&self) -> u32 {
        self.seats - self.on_board
    }

    fn board(&mut self, people: u32) {
        self.on_board += people;
    }

    fn retire(self) -> String {
        self.name
    }
}

fn main() {
    let mut heron = Ferry { name: String::from("Heron"), seats: 40, on_board: 0 };
    heron.board(12);
    println!("{} seats free", heron.free());
    let name = heron.retire();
    println!("{} is retired", name);
}
