fn main() {
    let weight = 1.98765432_f32;
    let texts = [
        ("{:.2}", format!("{:.2}", weight)),
        ("{:.4}", format!("{:.4}", weight)),
        ("{:.6}", format!("{:.6}", weight)),
        ("{}", format!("{}", weight)),
    ];
    for (format, text) in texts {
        let back: f32 = text.parse().unwrap();
        let verdict = if back == weight { "the same f32" } else { "another f32" };
        println!("{:6} {:10} {}", format, text, verdict);
    }
}
