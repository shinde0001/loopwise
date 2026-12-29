fn main() {
    let days: usize = 8;
    for size in [1usize, 2, 3, 4, 8, 10] {
        let steps = days.div_ceil(size);
        println!("batch size {:2}: {} steps in one epoch", size, steps);
    }
}
