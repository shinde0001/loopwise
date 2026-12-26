struct Ferry {
    seats: u32,
    on_board: u32,
}

impl Ferry {
    fn free(&self) -> u32 {
        self.seats - self.on_board
    }
}

fn main() {
    let wren = Ferry { seats: 150, on_board: 40 };
    println!("{}", wren.free());
    println!("{}", Ferry::free(&wren));
}
