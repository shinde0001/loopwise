use std::collections::BTreeMap;
use std::io;

fn main() {
    let n: usize = read_line().parse().unwrap();
    let mut timetable: BTreeMap<u32, String> = BTreeMap::new();
    for _ in 0..n {
        let line = read_line();
        let parts: Vec<&str> = line.split(' ').collect();
        timetable.insert(parts[0].parse().unwrap(), String::from(parts[1]));
    }
    let window = read_line();
    let ends: Vec<&str> = window.split(' ').collect();
    let from: u32 = ends[0].parse().unwrap();
    let to: u32 = ends[1].parse().unwrap();

    let mut any = false;
    for (minute, ferry) in timetable.range(from..=to) {
        println!("{} {}", minute, ferry);
        any = true;
    }
    if !any {
        println!("none");
    }
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
