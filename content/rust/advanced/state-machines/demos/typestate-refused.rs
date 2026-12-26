struct Docked {
    boarded: u32,
}

struct Sailing {
    boarded: u32,
}

impl Docked {
    fn board(mut self, n: u32) -> Docked {
        self.boarded += n;
        self
    }

    fn depart(self) -> Sailing {
        Sailing { boarded: self.boarded }
    }
}

fn main() {
    let ferry = Docked { boarded: 0 }.board(40);
    let ferry = ferry.depart();
    let ferry = ferry.board(5);
    println!("{}", ferry.boarded);
}
