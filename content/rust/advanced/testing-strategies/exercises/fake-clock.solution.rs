use std::io;

trait Clock {
    fn now(&self) -> u32;
}

struct FakeClock {
    minute: u32,
}

impl Clock for FakeClock {
    fn now(&self) -> u32 {
        self.minute
    }
}

fn minutes_late(clock: &dyn Clock, scheduled: u32) -> u32 {
    clock.now().saturating_sub(scheduled)
}

fn main() {
    let count: usize = read_line().parse().unwrap();
    for number in 1..=count {
        let line = read_line();
        let parts: Vec<u32> = line.split(',').map(|p| p.parse().unwrap()).collect();
        let clock = FakeClock { minute: parts[1] };
        let late = minutes_late(&clock, parts[0]);
        if late == 0 {
            println!("Boat {}: on time", number);
        } else {
            println!("Boat {}: {} minutes late", number, late);
        }
    }
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
