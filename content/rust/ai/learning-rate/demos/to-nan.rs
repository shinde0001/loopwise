fn main() {
    let mut weight: f64 = 0.0;
    let mut loss: f64 = 0.0;
    let mut seen_infinite = false;
    let mut step = 0;
    while !loss.is_nan() {
        let miss = weight * 4.0 - 9.0;
        loss = miss * miss;
        if loss.is_infinite() && !seen_infinite {
            seen_infinite = true;
            println!("step {}: the loss is infinite", step);
        }
        weight -= 0.15 * 2.0 * miss * 4.0;
        step += 1;
    }
    println!("step {}: the loss is not a number any more", step - 1);
}
