import time
import sys
import json

def module_parser(str):
    new_str = str.replace('cms.', '', 1)
    module_type, attributes = new_str.split('(', 1)
    cpp_module_name = attributes.split('"', 2)[1]
    # print(cpp_module_name)
    return module_type, cpp_module_name

def recursive(elem, nest, process_name, debugging, compound_id, process):
    children_list = []
    if not isinstance(elem, str):
        recursive(str(elem), nest, process_name, debugging, compound_id, process)
    elif isinstance(elem, str):
        if 'process' in elem:
            # print("Here", elem.replace('process.', ''))
            # print(eval(elem))
            indent = ''
            for i in range(nest):
                indent += '\t'
            if elem.replace('process.', '') == str(eval(elem)):
                if debugging: 
                    print(indent + str(eval(elem))) 
                # NEGATION MODULE
                if '~' in str(eval(elem)):
                    attributes = str(eval(elem.replace('~', '')).dumpPython())
                    # print(indent + '\t' + str(eval(elem.replace('~', '')).dumpPython()))
                    module_type, alt_label = module_parser(str(eval(elem.replace('~', '')).dumpPython()))
                    type = 'negation'
                # REGULAR MODULE
                else:
                    attributes = eval(elem).dumpPython()
                    # print(eval(elem).dumpPython()) # <====== 
                    # parameterNames_() - list of attributes
                    module_type, alt_label = module_parser(str(eval(elem).dumpPython()))
                    type = None
                child_dict = {}
                child_dict['id'] = compound_id # + '-' + str(eval(elem))
                child_dict['name'] = str(eval(elem)) # previously 'label'

                dir(elem) # <============

                child_dict['alt_label'] = alt_label
                child_dict['module_type'] = module_type
                # child_dict['attributes'] = attributes
                child_dict['type'] = type
                if debugging: 
                	print(indent+ child_dict['id'])
                return child_dict
            else:
                new_elem = elem.replace('process.', '')
                if debugging:
                    print(indent + new_elem)
                child_dict = {}
                nested_item = eval(elem).dumpSequencePython()
                # print(indent + nested_item) # <========
                # IGNORE MODULE
                if 'cms.ignore' in elem:
                    # print("process." + eval(elem).label_())
                    new_id = compound_id + "ignore" + "." # FIX HERE LATER, it was "str(count)"
                    child_dict = recursive("process." + eval(elem).label_(), nest+1, process_name, debugging, new_id, process)
                    # print(child)
                    child_dict['type'] = 'ignore'
                # MID-LEVEL SEQUENCE
                else:
                    child_dict['id'] = compound_id # + '-' + new_elem
                    child_dict['name'] = new_elem # previously "label"
                    child_dict['children'] = []
                    dump = eval(nested_item)._seq.dumpSequencePython().split('+')
                    # print("process dump", dump)
                    for count, d in enumerate(dump, start=1):
                        # print(count)
                        # print('\t\t', eval(d).dumpSequencePython())
                        new_id = compound_id + str(count) + "."
                        child = recursive(eval(d).dumpSequencePython(), nest+1, process_name, debugging, new_id, process)
                        child_dict['children'].append(child)
                    # children_list.append(child_dict)
                return child_dict
            # item = eval(elem)
            # print('process', item)
            # dump = eval(nested_item).dumpSequencePython().split('+')
            # print("process", dump)
            # for d in dump:
            #     print('\t', eval(d).dumpSequencePython())
            #     recursive(eval(d).dumpSequencePython())
        # TOP LEVEL SEQUENCE
        else:
            nested_item = eval("process." + str(elem)).dumpSequencePython()

            # getattr(process, elem)._seq._collection <===========

            dump = eval(nested_item)._seq.dumpSequencePython().split('+')
            # print("no process dump", dump)
            for count, d in enumerate(dump, start=1):
                # print(count)
                # print('\t', eval(d).dumpSequencePython())
                new_id = compound_id + str(count) + "."
                child = recursive(eval(d).dumpSequencePython(), nest+1, process_name, debugging, new_id, process)
                children_list.append(child)
            return children_list

def process_config():
	if process:
		debugging = False
		paths = process.paths_()
		my_list = paths.list
		number = 0
		hlt_list = []
		for count, item in enumerate(my_list, start=1):
			# print(count)
			if debugging:
				if number > 20:
					break
			dict = {}
			dict['id'] = str(count) + "."
			dict['name'] = item # previously "label"
			if debugging:
				print(item)
			children = recursive(item, 0, item, debugging, str(count) + ".", process)
			dict['children'] = children
			hlt_list.append(dict)
			if debugging:
				number += 1
		# print(hlt_list)
		# if debugging:
		#     with open("hlt.json", "w") as final:
		#         json.dump(hlt_list, final)
		return json.dumps(hlt_list)

process_config()