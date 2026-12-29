fn main() {
    let losses = [1.0_f32, 2.0, 4.0, 5.0];
    let mut mean = 0.0;
    for loss in losses {
        mean += loss / 4.0;
    }
    let mut squares = 0.0;
    for loss in losses {
        squares += (loss - mean) * (loss - mean) / 4.0;
    }
    println!("mean {:.2}", mean);
    println!("spread {:.2}", squares.sqrt());
}
