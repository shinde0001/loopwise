fn main() {
    let hours = [6, 8, 9, 14, 15];
    for pair in hours.windows(2) {
        println!("{} to {}: gap {}", pair[0], pair[1], pair[1] - pair[0]);
    }
    let names = ["Heron", "Swan", "Wren"];
    let seats = [40, 25, 60];
    for (name, seat) in names.iter().zip(seats.iter()) {
        println!("{} has {} seats", name, seat);
    }
}
