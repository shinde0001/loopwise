struct Docked {
    boarded: u32,
}

struct Sailing {
    boarded: u32,
}

impl Docked {
    fn depart(self) -> Sailing {
        Sailing { boarded: self.boarded }
    }
}

fn main() {
    let ferry = Docked { boarded: 40 };
    let sailing = ferry.depart();
    println!("{} sailing", sailing.boarded);
    println!("{} still at the pier", ferry.boarded);
}
