fn main() {
    let y = [0, 0, 0, 0, 0, 0, 1, 0];
    let p = [0, 0, 1, 0, 0, 0, 1, 0];
    let mut right = 0;
    let mut lazy_right = 0;
    for i in 0..y.len() {
        if p[i] == y[i] {
            right += 1;
        }
        if y[i] == 0 {
            lazy_right += 1;
        }
    }
    println!("model: {:.3}", right as f64 / y.len() as f64);
    println!("lazy:  {:.3}", lazy_right as f64 / y.len() as f64);
}
