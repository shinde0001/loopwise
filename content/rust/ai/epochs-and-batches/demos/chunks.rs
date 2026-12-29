fn main() {
    let days = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
    for (step, batch) in days.chunks(4).enumerate() {
        println!("step {}: {} days {:?}", step + 1, batch.len(), batch);
    }
}
