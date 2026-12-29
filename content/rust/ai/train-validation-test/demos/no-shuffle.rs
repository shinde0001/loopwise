fn show(name: &str, labels: &[u32]) {
    print!("{}:", name);
    for label in labels {
        print!(" {}", label);
    }
    println!();
}

fn main() {
    // The sailings were written down in order of the notebook: quiet, then busy, then full.
    let labels = [0, 0, 0, 1, 1, 1, 2, 2, 2, 2];
    show("train", &labels[0..6]);
    show("validation", &labels[6..8]);
    show("test", &labels[8..10]);
}
