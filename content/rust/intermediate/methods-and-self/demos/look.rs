struct Ferry {
    seats: u32,
    on_board: u32,
}

impl Ferry {
    fn free(&self) -> u32 {
        self.seats - self.on_board
    }

    fn is_full(&self) -> bool {
        self.free() == 0
    }
}

fn main() {
    let swan = Ferry { seats: 120, on_board: 120 };
    println!("Free: {}", swan.free());
    println!("Full: {}", swan.is_full());
}
