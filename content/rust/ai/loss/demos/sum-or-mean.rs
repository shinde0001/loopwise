fn main() {
    for count in [4, 8, 16] {
        let mut sum = 0.0_f32;
        for _ in 0..count {
            let miss = 1.0_f32;
            sum += miss * miss;
        }
        println!("{:>2} days: sum {:>4.1}, mean {:.1}", count, sum, sum / count as f32);
    }
}
