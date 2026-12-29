use std::collections::BTreeSet;

const LINES: [&str; 12] = [
    "1,Ash Bay,120", "1,Old Mill,95", "1,Ash Bay,120", "2,Reed Point,",
    "2,Ash Bay,-30", "2,Old Mill,88", "3,Stonehaven,9000", "3,Ash Bay,110",
    "3,Old Mill,92", "3,Old Mill,92", "4,North Pier,x", "4,Ash Bay,105",
];

enum Problem {
    Missing,
    NotANumber,
    Impossible,
}

fn clean_passengers(text: &str) -> Result<i64, Problem> {
    let text = text.trim();
    if text.is_empty() {
        return Err(Problem::Missing);
    }
    let n: i64 = text.parse().map_err(|_| Problem::NotANumber)?;
    if !(0..=400).contains(&n) {
        return Err(Problem::Impossible);
    }
    Ok(n)
}

fn main() {
    let mut seen = BTreeSet::new();
    let mut kept: Vec<i64> = Vec::new();
    let mut everything: Vec<i64> = Vec::new();
    let (mut missing, mut not_numbers, mut impossible, mut duplicates) = (0, 0, 0, 0);

    for (i, line) in LINES.iter().enumerate() {
        let parts: Vec<&str> = line.split(',').collect();
        if let Ok(n) = parts[2].trim().parse::<i64>() {
            everything.push(n);
        }
        match clean_passengers(parts[2]) {
            Err(Problem::Missing) => {
                missing += 1;
                println!("line {}: missing", i + 1);
            }
            Err(Problem::NotANumber) => {
                not_numbers += 1;
                println!("line {}: not a number", i + 1);
            }
            Err(Problem::Impossible) => {
                impossible += 1;
                println!("line {}: impossible", i + 1);
            }
            Ok(n) => {
                if seen.insert((parts[0], parts[1])) {
                    kept.push(n);
                } else {
                    duplicates += 1;
                    println!("line {}: duplicate", i + 1);
                }
            }
        }
    }

    let mean = |v: &[i64]| v.iter().sum::<i64>() as f64 / v.len() as f64;
    println!("kept {} of {}", kept.len(), LINES.len());
    println!("missing {}, not numbers {}, impossible {}, duplicates {}", missing, not_numbers, impossible, duplicates);
    println!("mean of every number that was read: {:.1}", mean(&everything));
    println!("mean of the clean records: {:.1}", mean(&kept));
}
