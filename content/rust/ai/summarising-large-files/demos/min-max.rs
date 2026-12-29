fn main() {
    let tickets = [3, 5, 1, 6, 2];
    let mut smallest = u32::MAX;
    let mut largest = 0;
    for n in tickets {
        smallest = smallest.min(n);
        largest = largest.max(n);
        println!("saw {}: smallest {}, largest {}", n, smallest, largest);
    }
}
