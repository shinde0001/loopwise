fn main() {
    // Engine room temperature in degrees, six days. The last two are the test part.
    let degrees = [28.0, 32.0, 28.0, 32.0, 58.0, 62.0];
    let train_mean = degrees[..4].iter().sum::<f64>() / 4.0;
    let all_mean = degrees.iter().sum::<f64>() / 6.0;
    println!("mean of the training part: {:.1}", train_mean);
    println!("mean of everything:        {:.1}", all_mean);
}
