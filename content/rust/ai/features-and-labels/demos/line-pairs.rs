fn main() {
    let x = [1.0, 2.0, 3.0, 4.0];
    let y = [3.0, 5.0, 7.0, 9.0];
    for i in 0..x.len() {
        println!("day {}: x = {} hundred passengers, y = {} people in the queue", i + 1, x[i], y[i]);
    }
}
