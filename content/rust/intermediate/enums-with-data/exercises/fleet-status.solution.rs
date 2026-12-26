use std::io;

enum Status {
    Running,
    Delayed(u32),
    InRepair { until: String },
}

impl Status {
    fn sails(&self) -> bool {
        match self {
            Status::InRepair { .. } => false,
            _ => true,
        }
    }

    fn delay(&self) -> u32 {
        match self {
            Status::Delayed(minutes) => *minutes,
            _ => 0,
        }
    }
}

struct Ferry {
    name: String,
    status: Status,
}

fn main() {
    let count: u32 = read_line().parse().unwrap();
    let mut fleet: Vec<Ferry> = Vec::new();
    for _ in 0..count {
        let line = read_line();
        let parts: Vec<&str> = line.split(',').collect();
        let status = if parts[1] == "late" {
            Status::Delayed(parts[2].parse().unwrap())
        } else if parts[1] == "repair" {
            Status::InRepair { until: String::from(parts[2]) }
        } else {
            Status::Running
        };
        fleet.push(Ferry { name: String::from(parts[0]), status });
    }
    let mut sailing = 0;
    let mut minutes = 0;
    for f in &fleet {
        match &f.status {
            Status::Running => println!("{}: running", f.name),
            Status::Delayed(m) => println!("{}: {} minutes late", f.name, m),
            Status::InRepair { until } => println!("{}: in repair until {}", f.name, until),
        }
        if f.status.sails() {
            sailing += 1;
        }
        minutes += f.status.delay();
    }
    println!("Sailing: {} of {}, {} minutes late in all", sailing, fleet.len(), minutes);
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
