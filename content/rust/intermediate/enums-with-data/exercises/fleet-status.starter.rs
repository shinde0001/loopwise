use std::io;

enum Status {
    Running,
    Delayed(u32),
    InRepair { until: String },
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
    println!("{} ferries", fleet.len());
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
