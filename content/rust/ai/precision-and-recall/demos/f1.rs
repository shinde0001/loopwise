fn f1(precision: f64, recall: f64) -> f64 {
    2.0 * precision * recall / (precision + recall)
}

fn main() {
    for (precision, recall) in [(0.75, 0.75), (0.50, 1.00), (0.02, 1.00)] {
        println!(
            "{:.2} and {:.2}: mean {:.2}, F1 {:.2}",
            precision,
            recall,
            (precision + recall) / 2.0,
            f1(precision, recall)
        );
    }
}
