use std::io;

fn main() {
    let mut hour = String::new();
    io::stdin().read_line(&mut hour).expect("could not read");
    let mut minute = String::new();
    io::stdin().read_line(&mut minute).expect("could not read");
    let mut crossing = String::new();
    io::stdin().read_line(&mut crossing).expect("could not read");
    let hour: u32 = hour.trim().parse().expect("hour: not a whole number");
    let minute: u32 = minute.trim().parse().expect("minute: not a whole number");
    let crossing: u32 = crossing.trim().parse().expect("crossing: not a whole number");
    let arrival = hour * 60 + minute + crossing;
    println!("Arrives at {:02}:{:02}", arrival / 60, arrival % 60);
}
