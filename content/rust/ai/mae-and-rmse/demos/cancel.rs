fn main() {
    let misses = [3.0, -3.0, 2.0, -2.0];
    let mut with_signs = 0.0;
    let mut without_signs = 0.0;
    for miss in misses {
        with_signs += miss;
        without_signs += f64::abs(miss);
    }
    println!("mean with signs: {:.2}", with_signs / 4.0);
    println!("mean without signs: {:.2}", without_signs / 4.0);
}
