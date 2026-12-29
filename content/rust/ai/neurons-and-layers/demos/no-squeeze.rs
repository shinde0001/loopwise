fn main() {
    // Two layers WITHOUT a squeeze: first y = 2 * x + 1, then z = 3 * y - 4.
    let x = 5.0;
    let y = 2.0 * x + 1.0;
    let z = 3.0 * y - 4.0;
    // One layer that does the same: z = 6 * x - 1.
    let one = 6.0 * x - 1.0;
    println!("two layers: {}", z);
    println!("one layer:  {}", one);
}
