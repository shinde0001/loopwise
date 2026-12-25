fn main() {
    let names = vec!["Swan", "Heron", "Osprey"];
    let seats = vec![120, 200];
    let speeds = vec![18, 22, 15];
    println!("{} has {} seats and goes {} km/h", names[1], seats[1], speeds[1]);
    println!("{} lists, {} {} {} values", 3, names.len(), seats.len(), speeds.len());
}
