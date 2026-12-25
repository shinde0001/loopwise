use std::io;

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
    let fleet = vec![
        Ferry { name: String::from("Swan"), speed: 18 },
        Ferry { name: String::from("Heron"), speed: 24 },
        Ferry { name: String::from("Osprey"), speed: 15 },
    ];

    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    let km: u32 = line.trim().parse().unwrap();

    for ferry in &fleet {
        println!("{}: {} minutes", ferry.name, ferry.minutes_for(km));
    }
}
