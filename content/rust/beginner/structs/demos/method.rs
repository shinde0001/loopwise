struct Ferry {
    name: String,
    speed: u32,
}

impl Ferry {
    fn minutes_for(&self, km: u32) -> u32 {
        km * 60 / self.speed
    }
}

fn main() {
    let heron = Ferry { name: String::from("Heron"), speed: 20 };
    println!("{} needs {} minutes for 30 km", heron.name, heron.minutes_for(30));
}
