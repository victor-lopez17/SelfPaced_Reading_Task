# Self Paced Reading Task

## ⚠️ _THE TASK STILL LACKS QUESTION TRIALS AND RANDOMIZATION OF ITEMS_ ⚠️

## 1. Description

This is a **self-paced reading task**, an experimental test commonly used for sentence processing.

These typically work with a moving window paradigm, by which only one segment of the target structure is shown at a time. The participants are asked to press, in this case, space bar to show the next segment and progress through the task.

This web-based test was designed using the [jsPsych](https://www.jspsych.org/latest/) package for _JavaScript_, involving the use of _HTML_ for web structure and _CSS_ for styling.

## 2. Objectives

As mentioned previously, this self-paced reading task is aimed at answering two research questions:

1. **RQ1**: Does the degree of overtness in number marking on the verb modulate the processing of ORs under mismatch conditions?

2. **RQ2**: ⚠️ _???_ ⚠️

## 3. Installation and Usage

There are two ways of running the experiment. 
### No Download
If you do not want access to the source code, just click on [this link](https://victor-lopez17.github.io/SelfPaced_Reading_Task/). Press "o" to download the .csv file with the results once the task has finished. 

### With Download
Here are the steps for installing and running the task:

1. Go to [Releases](https://github.com/Vieju17/SelfPaced_Reading_Task/releases) and select the **latest version**.
2. Download the zip file called _Source code_.
3. Unzip the file and save the contents to your preferred destination.
4. Right-click on the file named _index.html_, select _Open with..._ and then select _Google Chrome_. The task should now open on your browser and you should be able to proceed.
5. Once the task has finished, press "o" to download the data locally.

⚠️ **_Either way, it is strongly recommended to run the experiment on Google Chrome, as other web browsers might render it differently and cause visual artifacts, or worse._**

## 4. Understanding the File
Some of the columns that are included in the resulting .csv file are redundant or unnecessary. However, here are a few worth understanding:
1. **rt**: holds the reaction times in milliseconds from the start to the end of each  trial/row. 
2. **part_id**: holds the participant's ID number. 
3. **task**: holds the task type. There's `item` for the self-paced segments and `question` for the control questions. 
4. **item_id**: holds the item's ID number. 
4. **condition**: holds the condition code in which each item is presented.
5. **item_list**: holds the list that was used during that session (if any). 
6. **item_type**: holds the item type. There's `pr_item` for practice items, `exp_item` for experimental items and `fill_item` for filler items. 
7. **segment**: holds the segment number. From `s0`, where there is no segment presented, to `s5`, the final segment. 
10. **correct_answer** and **part_answer**: only in question trials, they hold the expected answer and the participant's actual answer, respectively. 
11. **correct**: holds a value that indicates whether the participant answered the question correctly (`1`) or incorrectly (`0`). 
