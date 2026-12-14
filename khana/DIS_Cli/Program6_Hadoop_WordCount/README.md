# Program 6 – Word Count using Hadoop MapReduce

**Aim:** Implement Word Count using Hadoop MapReduce.

## How it works (the explanation)

MapReduce processes big data in three phases:

```
 input line                      MAP                         SHUFFLE & SORT              REDUCE
 "Hadoop uses HDFS ..."  -->  (hadoop,1) (uses,1) ...  -->  hadoop -> [1,1]      -->   (hadoop, 2)
 "Hadoop is an open ..."      (hadoop,1) (is,1)  ...        is     -> [1,1]            (is, 2)
                                                            ...                        ...
```

`src/WordCount.java` has three parts:

- **`TokenizerMapper` (Map phase)** – splits each line into tokens, lower-cases them, strips non-alphanumeric characters, and emits `(word, 1)`.
- **`IntSumReducer` (Reduce phase)** – receives `(word, [1,1,...])` and emits `(word, sum)`. It is also set as the **combiner** (a local mini-reduce on the mapper's side that cuts network traffic – visible in the counters: *Combine input 32 → output 22*).
- **`main` (Driver)** – configures the `Job` (mapper, combiner, reducer, output key/value types) and takes **`args[0]` = input path**, **`args[1]` = output path**.

Points to stress: *key/value model*, *shuffle groups by key*, *combiner optimization*, *the output directory must NOT already exist*.

## Files

```
Program6_Hadoop_WordCount/
├── README.md
├── src/WordCount.java
└── input/sample.txt       <- sample input (same text as the lab output)
```

## Prerequisites

- Linux (Ubuntu) with **JDK 8/11/17** and **Hadoop 3.x** installed (standalone / local mode is enough – no HDFS cluster needed).
  - Check: `java -version`, `hadoop version`
  - If Hadoop is not installed: download from <https://hadoop.apache.org/releases.html>, extract, then
    ```bash
    export HADOOP_HOME=~/hadoop-3.3.6
    export PATH=$PATH:$HADOOP_HOME/bin
    export JAVA_HOME=/usr/lib/jvm/<your-jdk-folder>     # `hadoop version` must work
    ```

## How to run

All commands from this folder (`Program6_Hadoop_WordCount/`):

```bash
# 1. Compile against the Hadoop libraries
mkdir -p build
javac -classpath $(hadoop classpath) -d ./build src/WordCount.java

# 2. Package into a JAR
jar -cvf wordcount.jar -C ./build/ .

# 3. Look at the input
cat input/sample.txt

# 4. Run the job  (output folder must not exist yet)
rm -rf output
hadoop jar wordcount.jar WordCount input output

# 5. View the result
cat output/part-r-00000
```

Running against **HDFS** instead of local files (if a cluster is running):
```bash
hdfs dfs -mkdir -p /user/$USER/input
hdfs dfs -put input/sample.txt /user/$USER/input/
hadoop jar wordcount.jar WordCount /user/$USER/input /user/$USER/output
hdfs dfs -cat /user/$USER/output/part-r-00000
```

Running in **NetBeans** (as in the lab): add the Hadoop JARs under *Properties → Libraries → Add JAR/Folder* and set the two paths under *Properties → Run → Arguments*.

## Expected output

Job log (excerpt – job id/timestamps will differ):
```
INFO Job: Job job_local..._0001 completed successfully
Map-Reduce Framework
    Map input records=3
    Map output records=32
    Combine input records=32
    Combine output records=22
    Reduce input groups=22
    Reduce output records=22
```

`cat output/part-r-00000` (22 lines, `word<TAB>count`, sorted alphabetically):
```
a	1
an	1
and	2
data	1
distributed	1
for	4
framework	1
hadoop	2
hdfs	1
in	1
is	2
large	1
mapreduce	2
model	1
open	1
parallel	1
processing	3
programming	1
sets	1
source	1
storage	2
uses	1
```

## Troubleshooting

| Problem | Fix |
|---|---|
| `hadoop: command not found` | Add `$HADOOP_HOME/bin` to `PATH`. |
| `package org.apache.hadoop... does not exist` | Compile with `-classpath $(hadoop classpath)`. |
| `FileAlreadyExistsException: output ... already exists` | `rm -rf output` (or choose a new output name). |
| `JAVA_HOME is not set` | `export JAVA_HOME=...` (also in `$HADOOP_HOME/etc/hadoop/hadoop-env.sh`). |
| `ClassNotFoundException: WordCount` | Run from the folder containing `wordcount.jar`, and keep the class name `WordCount` (no package). |
