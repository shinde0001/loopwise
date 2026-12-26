struct Docked {
    port: String,
    boarded: u32,
}

struct Sailing {
    to: String,
    boarded: u32,
}

impl Docked {
    fn board(mut self, n: u32) -> Docked {
        self.boarded += n;
        self
    }

    fn depart(self, to: &str) -> Sailing {
        Sailing { to: String::from(to), boarded: self.boarded }
    }
}

impl Sailing {
    fn arrive(self) -> Docked {
        Docked { port: self.to, boarded: 0 }
    }
}

fn main() {
    let ferry = Docked { port: String::from("North Pier"), boarded: 0 };
    let ferry = ferry.board(40).board(5);
    println!("{} on board at {}", ferry.boarded, ferry.port);
    let ferry = ferry.depart("Ash Bay");
    println!("sailing to {} with {} on board", ferry.to, ferry.boarded);
    let ferry = ferry.arrive();
    println!("docked at {} with {} on board", ferry.port, ferry.boarded);
}
