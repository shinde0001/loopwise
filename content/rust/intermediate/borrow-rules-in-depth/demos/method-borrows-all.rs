struct Ferry {
    name: String,
    seats: u32,
}

impl Ferry {
    fn board(&mut self, people: u32) {
        self.seats -= people;
    }
}

fn main() {
    let mut swan = Ferry { name: String::from("Swan"), seats: 120 };
    let name = &swan.name;
    swan.board(30);
    println!("{} has {} seats left", name, swan.seats);
}
