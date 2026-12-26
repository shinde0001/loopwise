mod boats {
    pub struct Ferry {
        pub name: String,
        pub seats: u32,
    }
}

fn main() {
    let ghost = boats::Ferry { name: String::from("Ghost"), seats: 0 };
    println!("{} has {} seats", ghost.name, ghost.seats);
}
