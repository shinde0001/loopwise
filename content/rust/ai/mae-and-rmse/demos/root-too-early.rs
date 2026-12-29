fn main() {
    let misses = [0.0, 0.0, 0.0, 4.0];
    let mut roots = 0.0;
    let mut squares = 0.0;
    for miss in misses {
        roots += f64::sqrt(miss * miss);
        squares += miss * miss;
    }
    println!("root of each day, then the mean: {:.2}", roots / 4.0);
    println!("mean first, then one root:       {:.2}", f64::sqrt(squares / 4.0));
}
